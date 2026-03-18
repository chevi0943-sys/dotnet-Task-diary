using Microsoft.AspNetCore.Mvc;
// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860
namespace dotnet2.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class eventsController : ControllerBase
    {
        private static List<Event> events = new List<Event> {
            new Event { id = 1, title = "default", start = new DateOnly(2021, 01, 20) },
            new Event { id = 2, title = "gfd", start = new DateOnly(2021, 01, 20) }, 
            new Event { id = 3, title = "333", start = new DateOnly(2021, 01, 20) } };
        // GET: api/<eventsController>
        private static int Count = 100;

        [HttpGet]
        public IEnumerable<Event> Get()
        {
            return events;
        }

        // GET api/<eventsController>/5
        [HttpGet("{id}")]
        public string Get(int id)
        {
            for (int i = 0; i < events.Count; i++)
            {
                if (events[i].id == id)
                    return events[i].title;
            }
            return "none";
        }

        // POST api/<eventsController>
        // POST api/<eventsController>
        [HttpPost]
        public void Post([FromBody] Event newEvent)
        {
            // השרת מתעלם מה-id שהגיע (אם הגיע) ונותן אחד חדש מה-Count
            newEvent.id = Count++;
            events.Add(newEvent);
        }

        // PUT api/<eventsController>/5
        [HttpPut("{id}")]
        public void Put(int id, [FromBody] string value)
        {
            for (int i = 0; i < events.Count; i++)
            {
                if (events[i].id == id)
                    events[i].title = value;
            }
        }

        // DELETE api/<eventsController>/5
        [HttpDelete("{id}")]
        public void Delete(int id)
        {
            for (int i = 0; i < events.Count; i++)
            {
                if (events[i].id == id)
                {
                    events.RemoveAt(i);
                    break;
                }
            }
        }
    }
}