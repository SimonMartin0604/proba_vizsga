using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DanceStudioDesktop
{
    public class Course
    {
        private long id;
        private string name;
        private string type;
        private int length;
        private string instructor;

        public Course(long id, string name, string type, int length, string instructor)
        {
            this.id = id;
            this.name = name;
            this.type = type;
            this.length = length;
            this.instructor = instructor;
        }

        public long Id { get => id; }
        public string Name { get => name; }
        public string Type { get => type; }
        public int Length { get => length; }
        public string Instructor { get => instructor; }
    }
}
