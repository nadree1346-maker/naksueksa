-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Mar 21, 2026 at 01:08 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `student_system`
--

-- --------------------------------------------------------

--
-- Table structure for table `students`
--

CREATE TABLE `students` (
  `id` int(11) NOT NULL,
  `name` varchar(100) DEFAULT NULL,
  `student_id` varchar(50) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `year` int(11) DEFAULT NULL,
  `gender` varchar(10) DEFAULT NULL,
  `age` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `students`
--

INSERT INTO `students` (`id`, `name`, `student_id`, `image`, `year`, `gender`, `age`) VALUES
(93, 'Anan Sukjai', '67100001', NULL, 1, 'ชาย', 18),
(94, 'Suda Rakdee', '67100002', NULL, 2, 'หญิง', 19),
(95, 'Kanya Thongdee', '67100003', NULL, 3, 'หญิง', 20),
(96, 'Prasit Boonmee', '67100004', NULL, 4, 'ชาย', 22),
(97, 'Nida Saelim', '67100005', NULL, 1, 'หญิง', 18),
(98, 'Chaiwat Phan', '67100006', NULL, 2, 'ชาย', 19),
(99, 'Supaporn Wong', '67100007', NULL, 3, 'หญิง', 21),
(100, 'Thanakorn Dee', '67100008', NULL, 4, 'ชาย', 23),
(101, 'Ratchanee Klang', '67100009', NULL, 1, 'หญิง', 19),
(102, 'Worawit Khum', '67100010', NULL, 2, 'ชาย', 20),
(103, 'Siriporn Chan', '67100011', NULL, 3, 'หญิง', 22),
(104, 'Kittipong Noy', '67100012', NULL, 4, 'ชาย', 24),
(105, 'Pimchanok Sri', '67100013', NULL, 1, 'หญิง', 18),
(106, 'Apichai Bun', '67100014', NULL, 2, 'ชาย', 21),
(107, 'Jirawan Nam', '67100015', NULL, 3, 'หญิง', 20),
(108, 'Nattapong Jai', '67100016', NULL, 4, 'ชาย', 23),
(109, 'Patchara Fon', '67100017', NULL, 2, 'หญิง', 19),
(110, 'Somchai Lek', '67100018', NULL, 3, 'ชาย', 21),
(111, 'Waranya Ploy', '67100019', NULL, 4, 'หญิง', 22),
(112, 'Kritsana Moon', '67100020', NULL, 1, 'ชาย', 18);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(50) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `password`) VALUES
(1, 'admin', '1234');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `students`
--
ALTER TABLE `students`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `students`
--
ALTER TABLE `students`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=113;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
