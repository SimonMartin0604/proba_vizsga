using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows;

namespace DanceStudioDesktop
{
    public class Statisztika
    {
        private static List<Course> courses = new List<Course>();

        public static void Run()
        {
            try
            {
                LoadCourses();
                GroupCoursesCount();
                LongestCourse();
                InstructorByName();
            } catch (Exception ex)
            {
                Console.WriteLine("Nem sikerült csatlakozni az adatbázishoz! "+ex.Message);
                Console.ReadLine();
                Application.Current.Shutdown();
            }
        }

        private static void LoadCourses()
        {
            courses = Database.GetCourses();
        }

        private static void GroupCoursesCount()
        {
            int counter = 0;
            foreach (var item in courses)
            {
                if(item.Type == "group")
                {
                    counter++;
                }
            }
            Console.WriteLine("Csoportos kurzusok száma: " + counter);
        }

        private static void LongestCourse()
        {
            Course longestCourse = courses[0];

            foreach (var item in courses)
            {
                if (item.Length > longestCourse.Length)
                {
                    longestCourse = item; 
                }
            }
            Console.WriteLine($"A leghosszab kurzus: \n\tNév: {longestCourse.Name}\n\tTípus: {longestCourse.Type}\n\tHossz: {longestCourse.Length}\n\tOktató: {longestCourse.Instructor}");
        }

        private static void InstructorByName()
        {
            Console.Write("Adjon meg egy kurzus nevét: ");
            string inputName = Console.ReadLine();
            string outputInstructor = "";

            

            foreach (var item in courses)
            {
                if(inputName == item.Name)
                {
                    outputInstructor = item.Instructor;
                }
            }

            if(outputInstructor == "")
            {
                Console.WriteLine("Nincs ilyen kurzus!");
            } else
            {
                Console.WriteLine("A megadott kurzus oktatója: " + outputInstructor);
            }

        }


    }
}
