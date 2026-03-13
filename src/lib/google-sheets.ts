// Google Sheets API Integration
// This file handles form submission to Google Sheets

interface RegistrationData {
  studentName: string
  parentName: string
  email: string
  phone: string
  class: string
  board: string
  course: string
  message: string
  timestamp: string
}

// Google Apps Script Web App URL - Replace with your deployed script URL
const GOOGLE_SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL || ''

export async function submitToGoogleSheets(data: RegistrationData): Promise<{ success: boolean; message: string }> {
  try {
    if (!GOOGLE_SCRIPT_URL) {
      console.error('Google Script URL not configured')
      return { success: false, message: 'Configuration error. Please contact support.' }
    }

    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors', // Required for Google Apps Script
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...data,
        timestamp: new Date().toISOString(),
      }),
    })

    // Due to no-cors mode, we can't read the response
    // Assume success if no error was thrown
    return { success: true, message: 'Registration submitted successfully!' }
  } catch (error) {
    console.error('Error submitting to Google Sheets:', error)
    return { 
      success: false, 
      message: 'Failed to submit registration. Please try again or contact us directly.' 
    }
  }
}

// Alternative: Using Google Sheets API directly (requires API key setup)
export async function submitToGoogleSheetsAPI(data: RegistrationData): Promise<{ success: boolean; message: string }> {
  const SHEET_ID = process.env.NEXT_PUBLIC_GOOGLE_SHEET_ID
  const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_API_KEY

  if (!SHEET_ID || !API_KEY) {
    return { success: false, message: 'Configuration error. Please contact support.' }
  }

  try {
    const range = 'Registrations!A:I'
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${range}:append?valueInputOption=USER_ENTERED&key=${API_KEY}`

    const values = [
      [
        data.timestamp,
        data.studentName,
        data.parentName,
        data.email,
        data.phone,
        data.class,
        data.board,
        data.course,
        data.message,
      ],
    ]

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        range,
        majorDimension: 'ROWS',
        values,
      }),
    })

    if (response.ok) {
      return { success: true, message: 'Registration submitted successfully!' }
    } else {
      throw new Error('Failed to submit')
    }
  } catch (error) {
    console.error('Error:', error)
    return { 
      success: false, 
      message: 'Failed to submit registration. Please try again.' 
    }
  }
}
