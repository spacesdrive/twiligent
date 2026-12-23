import {
  Alert01Icon, ArrowDown01Icon, ArrowLeft01Icon, ArrowRight01Icon, ArrowRight02Icon, Book02Icon, Bookmark01Icon,
  BubbleChatIcon, BulbIcon, Calendar03Icon, CalendarCheckIn01Icon, Cancel01Icon, CancelCircleIcon, ChartColumnIcon,
  CheckListIcon, CheckmarkCircle02Icon, Clock01Icon, CloudIcon, CloudUploadIcon, Copy01Icon, DashboardSquare01Icon,
  Database01Icon, File02Icon, FileCodeIcon, HashtagIcon, HelpCircleIcon, Home01Icon, Image01Icon,
  InformationCircleIcon, Key01Icon, Layers01Icon, LibraryIcon, Link01Icon, ListViewIcon, LockKeyholeIcon,
  Login03Icon, Mail01Icon, Menu01Icon, Moon02Icon, PauseIcon, PencilEdit02Icon, PlayIcon, PlugIcon, PlusSignIcon,
  RefreshIcon, Search01Icon, SecurityCheckIcon, SentIcon, ServerStack01Icon, ServerStack02Icon, ShieldAlertIcon,
  Sun03Icon, Upload04Icon, UserGroupIcon, Video01Icon, ArrowUpRight01Icon, ClapperboardIcon, Comment01Icon,
  FlashIcon, PlaySquareIcon, Scissor01Icon, Settings01Icon, UnfoldMoreIcon, UserMultipleIcon, ViewIcon,
  FavouriteIcon, FilterHorizontalIcon, Globe02Icon, CommandLineIcon, TickDouble02Icon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react';
import type { SVGProps } from 'react';

export type IconProps = Omit<SVGProps<SVGSVGElement>, 'ref' | 'strokeWidth'> & { strokeWidth?: number };
export type Icon = (props: IconProps) => React.JSX.Element;

// one family at one stroke weight, the same set the app draws from; each icon draws in currentColor at 1em,
// so it takes its colour and size from the text beside it unless a class sets the size
function icon(source: IconSvgElement): Icon {
  return function SiteIcon({ strokeWidth = 1.7, ...rest }: IconProps) {
    return <HugeiconsIcon icon={source} size="1em" strokeWidth={strokeWidth} color="currentColor" aria-hidden="true" focusable="false" {...rest} />;
  };
}

// things and places
export const Book = icon(Book02Icon);
export const UsersGroup = icon(UserGroupIcon);
export const Login = icon(Login03Icon);
export const Plug = icon(PlugIcon);
export const Chart = icon(ChartColumnIcon);
export const Plane = icon(SentIcon);
export const Bookmark = icon(Bookmark01Icon);
export const QuestionCircle = icon(HelpCircleIcon);
export const Server = icon(ServerStack01Icon);
export const ServerSquare = icon(ServerStack02Icon);
export const Database = icon(Database01Icon);
export const Key = icon(Key01Icon);
export const Letter = icon(Mail01Icon);
export const Gallery = icon(Image01Icon);
export const Cloud = icon(CloudIcon);
export const CloudUpload = icon(CloudUploadIcon);
export const Checklist = icon(CheckListIcon);
export const CodeFile = icon(FileCodeIcon);
export const Calendar = icon(Calendar03Icon);
export const CalendarMark = icon(CalendarCheckIn01Icon);
export const ShieldCheck = icon(SecurityCheckIcon);
export const ChatDots = icon(BubbleChatIcon);
export const Widget = icon(DashboardSquare01Icon);
export const Layers = icon(Layers01Icon);
export const Library = icon(LibraryIcon);
export const Videocamera = icon(Video01Icon);
export const RefreshCircle = icon(RefreshIcon);
export const LockKeyhole = icon(LockKeyholeIcon);
export const Home = icon(Home01Icon);
export const DocumentText = icon(File02Icon);
export const Upload = icon(Upload04Icon);
export const ClockCircle = icon(Clock01Icon);
export const InfoCircle = icon(InformationCircleIcon);
export const Lightbulb = icon(BulbIcon);
export const DangerTriangle = icon(Alert01Icon);
export const ShieldWarning = icon(ShieldAlertIcon);
// small controls
export const AltArrowDown = icon(ArrowDown01Icon);
export const AltArrowRight = icon(ArrowRight01Icon);
export const AltArrowLeft = icon(ArrowLeft01Icon);
export const ArrowRight = icon(ArrowRight02Icon);
export const HamburgerMenu = icon(Menu01Icon);
export const CloseCircle = icon(CancelCircleIcon);
export const Close = icon(Cancel01Icon);
export const Magnifer = icon(Search01Icon);
export const Copy = icon(Copy01Icon);
export const CheckCircle = icon(CheckmarkCircle02Icon);
export const LinkMinimalistic = icon(Link01Icon);
export const Sun = icon(Sun03Icon);
export const Moon = icon(Moon02Icon);
export const Pen = icon(PencilEdit02Icon);
export const DangerTriangleLine = icon(Alert01Icon);
export const List = icon(ListViewIcon);
export const Add = icon(PlusSignIcon);
export const Hashtag = icon(HashtagIcon);
export const Pause = icon(PauseIcon);
export const Play = icon(PlayIcon);
// the app's own page icons, so the pictures of the dashboard match its sidebar
export const Dashboard = icon(DashboardSquare01Icon);
export const PlaySquare = icon(PlaySquareIcon);
export const Scissors = icon(Scissor01Icon);
export const Clapperboard = icon(ClapperboardIcon);
export const Flash = icon(FlashIcon);
export const Settings = icon(Settings01Icon);
export const Users = icon(UserMultipleIcon);
export const Comment = icon(Comment01Icon);
export const Eye = icon(ViewIcon);
export const Heart = icon(FavouriteIcon);
export const Filter = icon(FilterHorizontalIcon);
export const Globe = icon(Globe02Icon);
export const Terminal = icon(CommandLineIcon);
export const TickDouble = icon(TickDouble02Icon);
export const Sort = icon(UnfoldMoreIcon);
export const ArrowUpRight = icon(ArrowUpRight01Icon);
