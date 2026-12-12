import { useState } from 'react';

function SpaceBookingPage() {
  const [space, setSpace] =
    useState('');

  const [date, setDate] =
    useState('');

  const [startTime,
    setStartTime] =
    useState('');

  const [endTime,
    setEndTime] =
    useState('');

  return (
    <div>
      <h1>
        Space Booking
      </h1>

      <form>
        <select
          value={space}
          onChange={(e) =>
            setSpace(
              e.target.value
            )
          }
        >
          <option value="">
            Choose Space
          </option>

          <option>
            Study Room A
          </option>

          <option>
            Study Room B
          </option>

          <option>
            Conference Hall
          </option>
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) =>
            setDate(
              e.target.value
            )
          }
        />

        <input
          type="time"
          value={startTime}
          onChange={(e) =>
            setStartTime(
              e.target.value
            )
          }
        />

        <input
          type="time"
          value={endTime}
          onChange={(e) =>
            setEndTime(
              e.target.value
            )
          }
        />

        <button>
          Submit Booking
        </button>
      </form>
    </div>
  );
}

export default SpaceBookingPage;