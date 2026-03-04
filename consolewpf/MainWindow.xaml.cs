using System.Text;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Data;
using System.Windows.Documents;
using System.Windows.Input;
using System.Windows.Media;
using System.Windows.Media.Imaging;
using System.Windows.Navigation;
using System.Windows.Shapes;

namespace DanceStudioDesktop
{
    /// <summary>
    /// Interaction logic for MainWindow.xaml
    /// </summary>
    public partial class MainWindow : Window
    {
        private List<Course> courses = new List<Course>();

        public MainWindow()
        {
            InitializeComponent();
            courses = Database.GetCourses();
            try
            {
                dgCourses.ItemsSource = courses;
            } catch (Exception ex)
            {
                MessageBox.Show("Nem sikerült az adatbázishoz", "Hiba", MessageBoxButton.OK, MessageBoxImage.Error);
                Application.Current.Shutdown();
            }


        }

        

        private void Button_Click(object sender, RoutedEventArgs e)
        {
            if(dgCourses.SelectedItem == null)
            {
                MessageBox.Show("Először válasszon ki egy kurzust", "Figyelmeztetés", MessageBoxButton.OK, MessageBoxImage.Information);
                return;
            }

            Course selectedCourse = (Course)dgCourses.SelectedItem;
            var result = MessageBox.Show("Biztos szeretné törölni a kiválasztott kurzust?", "Megerősítés", MessageBoxButton.YesNo, MessageBoxImage.Question);
            if(result != MessageBoxResult.Yes)
            {
                return;
            }
            try
            {
                bool success = Database.DeleteCourse(selectedCourse.Id);
                if(success)
                {
                    //courses.Remove(selectedCourse);
                    dgCourses.Items.Refresh();
                    MessageBox.Show("Sikeres törlés", "Siker", MessageBoxButton.OK, MessageBoxImage.Information);
                }
            } catch (Exception ex)
            {
                MessageBox.Show("Nem sikerült a törlés!" + ex.Message, "Hiba", MessageBoxButton.OK, MessageBoxImage.Error);
            }
        }
    }
}