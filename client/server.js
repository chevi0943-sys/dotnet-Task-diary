document.getElementById('addEventBtn').addEventListener('click', function () {
  const title = document.getElementById('eventTitle').value;
  const date = document.getElementById('eventDate').value;

  if (!title || !date) {
    alert('אנא מלא כותרת ותאריך');
    return;
  }

  // קריאה ל-API להוספת האירוע
  axios.post('https://localhost:7041/api/Events',
    {
      title: title,
      start: date,
      end: date
    }
  )
    .then(response => {
      console.log('אירוע נוסף בהצלחה:', response.data);
      // איפוס השדות
      document.getElementById('eventTitle').value = '';
      document.getElementById('eventDate').value = '';





      const event = response.data; // כולל id, title, start, end

      // יצירת radio חדש
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "event";
      radio.value = event.id;
      radio.id = "event_" + event.id;

      const label = document.createElement("label");
      label.htmlFor = radio.id;
      label.textContent = event.title + " (" + event.start + ")";

      // הוספה ל־#radioContainer
      const container = document.getElementById("radioContainer");
      container.appendChild(radio);
      container.appendChild(label);
      container.appendChild(document.createElement("br"));
    })
    .catch(error => {
      console.error('שגיאה בהוספת האירוע:', error);
    });




});



// קוד ליצירת כפתורי רדיו דינמיים
const container = document.getElementById('radioContainer');
axios.get('https://localhost:7041/api/Events')
  .then(function (response) {
    const data = response.data;
    data.forEach(item => {
      // יצירת אלמנט input מסוג radio
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'options';   // כל הכפתורים שייכים לאותה קבוצה
      radio.value = item.id;

      // יצירת label עם כל המידע שרוצים להציג
      const label = document.createElement('label');
      label.textContent = `${item.id} - ${item.title} (${item.start})`;

      label.prepend(radio); // מוסיפים את הכפתור לפני הטקסט

      // מוסיפים ל-container
      container.appendChild(label);
      container.appendChild(document.createElement('br'));
    });
  })
  .catch(function (error) {
    console.error('שגיאה בקריאת ה-API:', error);
  });


// קוד למחיקת אירוע
document.getElementById('deletEventBtn').addEventListener('click', function () {
  const selectedRadio = document.querySelector('input[name="options"]:checked');


  if (!selectedRadio) {
    alert('אנא בחר אירוע למחיקה');
    return;
  }
  const eventId = selectedRadio.value;
  console.log(eventId);
  // קריאה ל-API למחיקת האירוע
  axios.delete(`https://localhost:7041/api/Events/${eventId}`)
    .then(response => {
      console.log('אירוע נמחק בהצלחה:', response.data);
      // הסרה מה־DOM
      if (selectedRadio) {
        // הסר גם את ה-label שמכיל את ה-radio
        const label = selectedRadio.parentElement;
        label.remove();

      }
    })
    .catch(error => {
      console.error('שגיאה במחיקת האירוע:', error);
    });




});











/////////////////////
// קוד ליצירת כפתורי רדיו דינמיים
const container2 = document.getElementById('radioContainer2');
axios.get('https://localhost:7041/api/Events')
  .then(function (response) {
    const data = response.data;
    data.forEach(item => {
      // יצירת אלמנט input מסוג radio
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'options1';   // כל הכפתורים שייכים לאותה קבוצה
      radio.value = item.id;
      radio.title = item.title;
      radio.start = item.start;
      radio.end = item.end;
      // יצירת label עם כל המידע שרוצים להציג
      const label = document.createElement('label');
      label.textContent = `${item.id} - ${item.title} (${item.start})`;

      label.prepend(radio); // מוסיפים את הכפתור לפני הטקסט

      // מוסיפים ל-container
      container2.appendChild(label);
      container2.appendChild(document.createElement('br'));
    });
  })
  .catch(function (error) {
    console.error('שגיאה בקריאת ה-API:', error);
  });
/////////////////////////

/////////////////////////
// קוד לעדכון אירוע
let eventId = 0;
document.getElementById('updatingEventBtn').addEventListener('click', function () {
  const selectedRadio = document.querySelector('input[name="options1"]:checked');
  if (!selectedRadio) {
    alert('אנא בחר אירוע לעדכון');
    return;
  }
  eventId = selectedRadio.value;
  console.log(eventId, selectedRadio.title, selectedRadio.start);
  document.getElementById('eventTitle5').value = selectedRadio.title;
  document.getElementById('eventDate5').value = selectedRadio.start;
});

document.getElementById('updatingEventBtn777777').addEventListener('click', function () {

  const title = document.getElementById('eventTitle5').value;
  const date = document.getElementById('eventDate5').value;

  if (!title || !date) {
    alert('אנא מלא כותרת ותאריך');
    return;
  }

  // קריאה ל-API להוספת האירוע
  axios.post('https://localhost:7041/api/Events', {
    title: title, // ודאי שהשם כאן תואם לשם השדה ב-C# (title בכתב קטן)
    start: date,  // תואם ל-start ב-C#
    end: date     // תואם ל-end ב-C#
  })
  
    .then(response => {
      console.log('אירוע נוסף בהצלחה:', response.data);
      // איפוס השדות
      document.getElementById('eventTitle').value = '';
      document.getElementById('eventDate').value = '';
    })
    .catch(error => {
      console.error('שגיאה בהוספת האירוע:', error);
    });


});



document.getElementById('updatingEventBtn777777').addEventListener('click', function () {
  const selectedRadio = document.querySelector('input[name="options1"]:checked');
  if (!selectedRadio) {
    alert('אנא בחר אירוע למחיקה');
    return;
  }
  const eventId = selectedRadio.value;
  console.log(eventId);
  // קריאה ל-API למחיקת האירוע
  axios.delete(`https://localhost:7041/api/Events/${eventId}`)
    .then(response => {
      console.log('אירוע נמחק בהצלחה:', response.data);
      // אפשר להוסיף כאן קוד לעדכון ה-UI אם רוצים
    })
    .catch(error => {
      console.error('שגיאה במחיקת האירוע:', error);
    });
});


document.addEventListener("DOMContentLoaded", function () {
  axios.get("https://localhost:7041/api/Events")
    .then((res) => {
      var calendarEl = document.getElementById("calendar");
      var calendar = new FullCalendar.Calendar(calendarEl, {
        initialView: "dayGridMonth",
        events: res.data,
      });
      calendar.render();
    });
});